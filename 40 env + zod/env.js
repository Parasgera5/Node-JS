export const PORT = isNaN(process.env.PORT) ? 3000 : parseInt(process.env.PORT)

import {z, ZodError} from "zod";
// const ageSchema = z.number().min(18).max(100).int();
// const userAge = 17;
// const parseUserAge = ageSchema.parse(userAge);
// console.log(parseUserAge);



// try {
//     const verifyAge = z.number().min(18).max(100).int();
//     const userAge = 10;
//     const verifiedAge = verifyAge.parse(userAge);
//     console.log(verifiedAge);
// } catch (error) {
//     if(error instanceof ZodError){
//         console.log(error.issues[0].message);
//     }
//     else {
//         console.log(error);
//     }
// }


const verifyAge = z.number().min(18).max(100).int();
const userAge = 10;

const { data, error, success } = verifyAge.safeParse(userAge);

if (!success) {
  console.log(error.issues[0].message); // "Number must be greater than or equal to 18"
} else {
  console.log("Valid age:", data);
}



const portSchema = z.coerce.number().min(1).max(65535).default(3000);
const port = portSchema.parse(process.env.PORT)