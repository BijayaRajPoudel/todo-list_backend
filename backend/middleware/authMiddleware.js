import jwt from "jsonwebtoken";

export const checkUser = (req, res, next) =>{
    try{
        // console.log(req.headers.authorization.split(" ")[1]);
        const token = req.headers?.authorization?.split(" ")[1];

        if(!token){
            return res.status(400).send({message: "Please login first.."})
        }

        const user = jwt.verify(token, "secretkey");


        req.user = user.userRole === "admin" ? "Admin" : user.userRole === "staff" ? "Staff" : "User";

        next();
        
        // user.userRole === "admin" ? next() :  res.send({message: "user unauthorized"});
        


    }catch(err){
        console.log(err);
        
    }

}

export const isAdmin = (req, res, next) =>{
     console.log(req.user);

     if(req.user === "Admin"){
        next();
     }else{
        return res.status(403).send({message: "user unauthorized"});
     }
}

export const isAdminOrisStaff = (req, res, next) =>{
    //  console.log(req.user);

     if(req.user === "Admin" || req.user === "Staff"){
        next();
     }else{
        return res.status(403).send({message: "user unauthorized"});
     }
     
}