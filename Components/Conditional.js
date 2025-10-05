// const Conditional =()=>{

//      let isLogin =false;
//      if(isLogin)
//      {
//         return(
//             <div>
//                 <button>login</button>
//             </div>
//         );
//      }
//      else{
//         return(
//             <div>
//                 <h1>prasanta kumar</h1>
//                 <button>logout</button>
//             </div>
//         );
//     }
// }

// export default Conditional;


//OR TECHNIQUES..


const Conditional=()=>{
    let isLogin=true;
    if(isLogin){
     return <Profile/>;
    }
    else{
    return <Logout/>
    }
}
const Profile =()=>{
  return(
    <div>
        <h1>prasanta</h1>
        <button>logout</button>
    </div>
  );
}
const Logout=()=>{
    return(
        <div>
            <button>login</button>
        </div>
    );
}
export default Conditional;