
// propTypes = a mechanism that ensures tath the passed value is of the correct datatype.
// age: PropTypes.number 

import PropTypes from 'prop-types'

function Student ({ name = "Guest", age = 0, isStudent = false }){
    return(
        <div className="student">
            <p>Id: id</p>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <p>Student: {isStudent ? "Yes" : "No"}</p>
        </div>
    );

}
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
}
// Student.defaultProps = {
//     name: "Guest",
//     age: "0",
//     isStudent: false,
// }

export default Student