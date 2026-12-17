const express = require('express');
const app = express();
const PORT = 8000;

const path = require ('path');

app.use(express.json());
app.use('/static', express.static(path.join(__dirname, 'public')));


const posts = [
    {
        id: 1,  
        title: 'What VDM said about Malaria', 
        content: "Do you know that you can get malaria from mosquito? what is mosquito? Mosquito is a tiny parasite that gives malaria after feeding on it's host"
    },
    {   
        id: 2,
         title: 'APC vs NDC', 
         content: 'APC has ruined this country. Their suppoerters are only after money. vote for NDC'
        },
    {
        id: 3,
         title: 'Watch out this amazing video', 
         content: `Hello world! have you watched this 
         amazing video of digital dream ICT academy? come 
         and learn full stack developement from master Henry.
         The world is revolving around Tech hahahaa. so tell me what you think about this academy` 
        }
    
];

app.get('/',(req, res)=>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'));

})

app.get('/posts', (req, res)=>{
    res.json(posts);
    //console.log(posts)
})

app.post('/create-post', (req, res)=>{
    try {
        //console.log(req.body);
        let newId = posts.length;
        //console.log(newId);
    
        const newBlog = {id: newId++, 
            title: req.body.title, 
            content: req.body.content};

        posts.push(newBlog);
    
        res.status(201).json({
            ok: true,
            message: 'Post created successfully',
            post: newBlog
        });
    } catch (error) {
        res.status(500).json({
            ok: false,
            message: 'Server error'
        });
    }
    
})




app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
});