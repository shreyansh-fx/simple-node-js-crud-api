This is a basic api that performs CRUD operations- create , read , update and delete , data from the connected database 
--> Learned how to setup and connect database - MongoDB via mongoose and node js
--> Middleware and Routes/Controllers were a new concept I learned  they help in keeping the code well organised 
--> I learned how to test my code via Tools like Postman and Insomnia , I currently prefer Insomnia , its more easy to use, sure postman will come in handy later
--> I also learned to configure .env file and learned git/github along the way , I'm not uploading my previous 4 commits due to me leaking my passwords in open , had to delete the git init folder 


-----------------------------------------------------------------------------------------




npm i express-generator , express --> creates the whole file structure!
emapp --> usefull code snippet!
npm install mongodb
npm i mongoose

...my url is exposed too rn , how to get that env thing?

    
⁉️How to use ".env" file?-->
1. npm i dotenv
2. require('dotenv').config(); --> at the top of server.js
3. create a .env file in root directory
4. add your variables in .env file like this : MONGO_URI=your_mongo_db_url
5. access it in server.js like this : process.env.MONGO_URI
    

   
🧩 1️⃣ URL is a type of URI
URI (Uniform Resource Identifier) → general term
URL (Uniform Resource Locator) → specific type of URI that points to a network location
    



git remote add origin https://github.com/shreyansh-fx/{--name--}
git branch -M main
git push -u origin main
