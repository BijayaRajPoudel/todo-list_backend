import db from "../database/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"


export const login = (req, res) =>{
    try{


        const {email, password} = req.body;

        const q = 'select * from user where email = ?';


        db.query(q, [email] ,(err, result)=>{
            if(err){
                return res.status(500).send({message: "Error while executing query", error: err});
            }
            
            if(result.length === 0){
                return res.status(404).send({message: "No user found"});
            }

            const isPasswordMatch = bcrypt.compareSync(password, result[0].password)




            if(isPasswordMatch){
                const token = jwt.sign({userId: result[0].id, userRole: result[0].role}, "secretkey");

                const {password, ...others} = result[0];

                return res.status(200).send({message: "User Logged In", data: others, token: token})
            }


            return res.status(400).send({message: "email or password not match.."})



        })



    }catch(err){
        console.log(err);
        
    }
}