import "./Button.css";

const Button = ({
    children,
    variant = "primary",
    onClick,
    href,
}) => {

    if (href) {
        return (
            <a
                href={href}
                className={`btn ${variant}`}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            onClick={onClick}
            className={`btn ${variant}`}
        >
            {children}
        </button>
    );
};

export default Button;