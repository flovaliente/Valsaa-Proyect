/*export const authorization = (role) =>{
    return(req, res, next) =>{
      console.log(req.user);
      if(!req.user){
        return res.status(401).send({ error: 'Unauthorized'});
      }
      if(req.user.user.role != role){
        return res.status(403).send({ error: 'Not permissions'})
      }
  
      next();
    }
}*/

// La API responde JSON; las vistas de Handlebars redirigen a una página
const deny = (req, res, status) => {
  if (req.originalUrl.startsWith('/api/')) {
    return res.status(status).send({ status: 'error', message: status === 401 ? 'Not authenticated.' : 'Permission denied.' });
  }
  return res.redirect("/unauthorized");
};

// Deja pasar al administrador o al dueño del recurso.
// isOwner recibe el usuario del token y el request.
const ownerOrAdmin = (isOwner) => (req, res, next) => {
  const user = req.user?.user;
  if (!user) return deny(req, res, 401);
  if (user.role === 'Admin' || isOwner(user, req)) return next();
  return deny(req, res, 403);
};

export const ownCart = ownerOrAdmin((user, req) => String(user.cart) === req.params.cid);
export const ownAccount = ownerOrAdmin((user, req) => String(user._id) === req.params.uid);

export const authorization = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.isAuthenticated()) {
      return deny(req, res, 401);
    }

    const userRole = req.user.user.role;
    if (allowedRoles.includes(userRole)) {
      return next();
    }

    return deny(req, res, 403);
  };
}

/*export const authorization = (role) => (req, res, next) => {
  if (req.user.user.role === role) return next();
    
  res.status(401).send({ error: 'Unauthorized'});
};*/