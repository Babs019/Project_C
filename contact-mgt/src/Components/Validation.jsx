export default function Validation(values) {
    let errors = {}

    if (values?.name) {
    if (values.name === "") {
        errors.name = "Name is required"
    }else if (values.name.length < 3 || values.name.length > 30) {
        errors.name = "Name must be between 3-30 characters"
    } else if (!/^[a-zA-Z ]+$/.test(values.name)) {
        errors.name = "Name must contain only letters and spaces"
    }
    }
    
    if (values.email === "") {
        errors.email = "Email is required"
    // } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{3,}$/i.test(values.email)) {
    //     errors.email = "Invalid email address"
    }

    if (values.password === "") {
        errors.password = "Password is required"
    } 
    // else if (values.password.length < 6 || values.password.length > 20) {
    //     errors.password = "Password must be between 6-20 characters"
    // } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(values.password)) {
    //     errors.password = "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character"
    // }

    return errors;
}