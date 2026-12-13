import React from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({children}) => {const [User,setUser] = React.useState(null)
  return(
    <UserContext.Provider value={{user, setuser}}>
      {children}
    </UserContext.Provider>
  )
}

export default UserContextProvider
// here value is prop.
