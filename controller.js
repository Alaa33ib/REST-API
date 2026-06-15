import fsp from 'fs/promises';

async function getUsers(req, res) {
    try{
        const data = await fsp.readFile('./userData.json', 'utf-8');
        const users = JSON.parse(data);

        var response = [
            {
                "message": "Here is the list of users"
            },
            users
        ];
        res.statusCode = 200;
        res.setHeader('content-type', 'application/json');
        res.end(JSON.stringify(response));
        }catch(error){
            res.statusCode=500;
            res.end(JSON.stringify({error: "failed to read database file"}));
        }
    }

function createUser(req, res){
    let body='';
    req.on('data', (chunk)=> body+=chunk);
        req.on('end', async ()=>{
        try{
            const postBody = JSON.parse(body);
            
            const data = await fsp.readFile("./userData.json", "utf-8");
            const currentUsers = JSON.parse(data);

            currentUsers.push(postBody);

            await fsp.writeFile("./userData.json", JSON.stringify(currentUsers, null, 2));

            var response = [
                {
                    "text": "User added successfully"
                },
                postBody
            ]
            res.statusCode = 201;
            res.setHeader('content-type', 'application/json');
            res.end(JSON.stringify(response))
        } catch(error){
            res.statusCode = 500;
            res.setHeader('content-type', 'application/json');
            res.end(JSON.stringify({ error: "Failed to save user to database" }));
        }
    })
}

export {getUsers, createUser};
