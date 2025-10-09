import React, {useEffect ,UseState} from 'react';
import axios from 'axios';

const Userlist = () => {
    const [users,setUsers] = useState([]);

    useEffect( ()=> {
        const fetchData = async() => {
            try{
                const {data}= await axios.get("");
                setUsers(data);

            }catch (err){
                console.error("error fetching data:",err)
            }
        };
        fetchData();
    },[]);
}
return (
    <div>
        <h3> userList </h3>
        <ul>
            (users.map({{_id,name, email} = >(
                <l1 key = {_id}>
                    
                </l1>
            )
            ))
        </ul>
    </div>
)
