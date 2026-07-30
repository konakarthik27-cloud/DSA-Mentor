function Navbar(props){
    return(
        <nav>
            <h1>{props.title}</h1>
            <p>{props.subtitle}</p>
        </nav>
    );
}
export default Navbar;