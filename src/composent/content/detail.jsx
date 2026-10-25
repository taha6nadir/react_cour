import Logo from "../../img/logo192.png"
function Detail(){
    return(
        <div className="card">
            <div className="profile">
            <img src={Logo} alt="" />
            <h1>Taha Nadir</h1>
            </div>
            <div className="info">
                <p>studet ID:12342784</p>
                <p>classe: 4</p>
                <p><q>section : A</q></p>
            </div>
        </div>
    )
}
export default Detail