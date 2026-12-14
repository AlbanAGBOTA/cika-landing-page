import "./Button.css";
const Button = ({ children, variant, onClick }) => {
    return (
        <button className={`btn ${variant || 'primary'}`}
            onClick={onClick}
        >
            {children}
        </button>
    )
}
export default Button;



// const Button = ({ children, variant = "primary", onClick }) => {
//   return (
//     <button
//       className={`button button--${variant}`}
//       onClick={onClick}
//     >
//       {children}
//     </button>
//   );
// };

// export default Button;