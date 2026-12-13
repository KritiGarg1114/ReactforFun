// though when we could have easily made a separate file naming global.variable but it will cause state async coz anyone can update variable and even the components we dont want to update will get update and it will reflect everywhere ...

import React from 'react'
const UserContext = React.createContext()
export default UserContext;

// after wrapping comps. by UserContext like this it becomes a provider it means all the comps b/w wrap get access to global UserContext 
// thus every context is a provider as basically it is providing a variable

// now all comps can get direct access of any state through UserContext
/*
{<UserContext>
<Login/>
<Card>
  <Data/>
</Card>
</UserContext>
}
*/
