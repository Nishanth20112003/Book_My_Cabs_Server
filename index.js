const express = require("express");
const app = express();
const cors = require('cors')
const PORT = 5000
const formRoutes = require('./Routes/formRoute')
// middleware to parse json
app.use(cors())
app.use(express.json());


// routes 
app.get('/testing', (req, res) => {
    res.send("Hello, your bakcned is here..")
});
app.use('/form', formRoutes)
// app.post('/formData', (req, res)=>{
//     console.log(" form data request :  ", req.body);
//     res.send("request send successfully.")
// })

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
