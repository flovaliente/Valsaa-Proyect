import express from 'express';//
import path from 'path';
import handlebars from 'express-handlebars';
import mongoose from 'mongoose';//
import session from 'express-session';//
import mongoStore from 'connect-mongo';//
import passport from 'passport';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import swaggerJsdoc from "swagger-jsdoc";
import swaggerUiExpress from "swagger-ui-express";

import productsRouter from './routers/productsRouter.js';
import cartRouter from './routers/cartRouter.js';//
import indexRouter from './routers/indexRouter.js';//
import chatRouter from './routers/messageRouter.js';//
import userRouter from './routers/userRouter.js';//
import ticketRouter from './routers/ticketRouter.js';
import orderRouter from './routers/orderRouter.js';
import initializatePassport from './config/passportConfig.js';
import  __dirname  from './utils/constUtil.js';
import { addLogger } from './utils/logger.js';

dotenv.config();


const app = express();

//MongoDB connect
// Si la conexión falla (cluster pausado, sin internet, certificados) el server no se cae:
// avisa el motivo y reintenta. Antes el error tiraba abajo todo el proceso.
const URI = process.env.URI;
const RETRY_DELAY_MS = 10000;

const connectToDatabase = async () => {
  try {
    await mongoose.connect(URI);
    console.log('✅ Conectado a MongoDB');
  } catch (error) {
    const reason = [...(error.reason?.servers?.values() ?? [])].map(server => server.error?.cause?.code ?? server.error?.message).find(Boolean) ?? error.message;
    console.error(`❌ No se pudo conectar a MongoDB (${reason}). Reintentando en ${RETRY_DELAY_MS / 1000} segundos...`);
    setTimeout(connectToDatabase, RETRY_DELAY_MS);
  }
};
connectToDatabase();

let wasConnected = false;
mongoose.connection.on('connected', () => { wasConnected = true; });
mongoose.connection.on('disconnected', () => {
  if (wasConnected) console.warn('⚠️ Se perdió la conexión con MongoDB, reintentando...');
});

//Middlewares
app.use(express.json());//
app.use(express.static('public'));//
app.use(express.urlencoded({ extended: true }));//
app.use("/js", express.static(__dirname + "/path/to/js"));
app.use(cookieParser());

// Sin base de datos, la API responde enseguida con 503 en vez de dejar el pedido colgado
app.use('/api', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).send({ status: 'error', message: 'Database unavailable.' });
  }
  next();
});

//Use express-session before passport
const sessionMiddleware = session({
  // Usa la misma conexión de mongoose (antes abría otra, que también podía tirar abajo el server)
  store: mongoStore.create({
    clientPromise: new Promise(resolve => mongoose.connection.once('connected', () => resolve(mongoose.connection.getClient()))),
    ttl: 20,
  }),
  secret: "secretPhrase",
  resave: true,
  saveUninitialized: true,
});

// La API se autentica con JWT y no necesita sesión. La sesión (guardada en MongoDB) solo la usan
// las vistas de Handlebars y el login con GitHub. Antes cada pedido a la API la leía y la guardaba
// en la base: si la conexión fallaba en ese momento, el pedido terminaba en un error 500.
const usesSession = (req) => !req.path.startsWith('/api/') || req.path.startsWith('/api/users/github');
const onlyWithSession = (middleware) => (req, res, next) => usesSession(req) ? middleware(req, res, next) : next();

app.use(onlyWithSession(sessionMiddleware));

//Passport
initializatePassport();
app.use(passport.initialize());
app.use(onlyWithSession(passport.session()));

//Logger
app.use(addLogger);

// Configurar Handlebars con el helper
app.engine('handlebars', handlebars.engine({
  defaultLayout: 'main',
  helpers: {
      ifCond: function (v1, v2, options) {
          if (v1 === v2) {
              return options.fn(this);
          }
          return options.inverse(this);
      }
  },
  runtimeOptions: {
    allowProtoPropertiesByDefault: true,
    allowProtoMethodsByDefault: true,
  }
}));

//Handlebars config
//app.engine('handlebars', handlebars.engine());//
app.set('views', __dirname + "/../views");//
app.set('view engine', 'handlebars');//


//Routers
app.use('/', indexRouter);//
app.use('/api/users', userRouter);//
app.get('/realTimeProducts', indexRouter);
app.use('/api/products', productsRouter);//
app.use('/api/carts', cartRouter);//
app.use('/api/message', chatRouter);//
app.use('/api/ticket', ticketRouter);
app.use('/api/orders', orderRouter);

//Swagger
const swaggerOptions = {
  definition: {
    openapi: "3.1.0",
    info: {
      title: "VALSAA",
      version: "1.0.0",
      description: "API for VALSAA Store",
    },
  },
  apis: [`${__dirname}/../docs/**/*.yaml`],
};
const specs = swaggerJsdoc(swaggerOptions);
app.use("/api/docs", swaggerUiExpress.serve, swaggerUiExpress.setup(specs));

/*app.use((error, req, res, next) => {
  const message = `Ocurrio un error: ${error.message}`;
  console.log(message);
  res.status(500).json({ status: 'error', message });
});*/

export default app;