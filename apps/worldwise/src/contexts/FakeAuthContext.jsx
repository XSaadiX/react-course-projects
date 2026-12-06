import {createContext,useContext, useReducer} from 'react';

const AuthContext = createContext();

const initialState={
    user:null,
    isAuthenticated: false
}


function reducer(state,action){
    switch(action.type){
        case 'login':
            return{
                ...state, user:action.payload ,isAuthenticated:true
            }
            case 'logout':
                return{
                    ...state, user:null,isAuthenticated: false 
                }
                default: throw new Error("Unknown Action")
            }
        }
        
 const FAKE_USER = {
  name: "Saadi",
  email: "saadi@worldwise.app",
  password: "react2026",
  avatar:
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" rx="50" fill="#00c46a"/><text x="50" y="64" font-family="Arial,sans-serif" font-size="44" font-weight="700" fill="#fff" text-anchor="middle">S</text></svg>'),
};

 function AuthProvider({children}){
    const [{user, isAuthenticated},dispatch]= useReducer(reducer,initialState)

    function login(email,password){
        if(email===FAKE_USER.email&&password===FAKE_USER.password){
            dispatch({type:'login',payload:FAKE_USER})
        }
    }

    function logout(){
            dispatch({type:'logout'})
    }

    return <AuthContext.Provider value={{user,isAuthenticated,login,logout}}>{children}</AuthContext.Provider>

}



function useAuth(){
    const context= useContext(AuthContext)
    if(context===undefined)
        throw new Error("AuthContext was used outside the AuthProvider ")
    return context
}

export {AuthProvider , useAuth ,AuthContext}