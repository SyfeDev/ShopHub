import "../styles/Auth.css"
 
const Auth = () => {
  return (
    <div className="page"> 
    <div className="container">
      <h1 className="page-title">Sign Up</h1>
      <form className="auth-form">
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email </label>
            <input className="form-input" type="email" id="eamil"/>         
        </div>
         <div className="form-group">
          <label className="form-label" htmlFor="password">Password </label>
            <input className="form-input" type="password" id="password" />         
        </div>
        <button type="submit" className="btn btn-primary btn-larg" >Sign Up</button>
      </form>
      <div className="auth-switch">

        <p >Already have an account <span className="auth-link ">Login</span></p>
      </div>
    </div>
    </div>
  )
}

export default Auth