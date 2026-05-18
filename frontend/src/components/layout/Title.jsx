import { Link } from "react-router-dom"

const Title = ({ children }) => {
  return (
    <Link to="/">
        <h1 className="transition-all duration-300 hover:scale-105">
          {children}
        </h1>
    </Link>
  )
}

export default Title
