import PropTypes from "prop-types"

const Button = ({variant, size, children, ...rest}) => (
    <button className={[`btn btn-${variant} btn-${size}`]} {...rest}>
        {children}
    </button>
)

export default Button

Button.propTypes = {
    variant: PropTypes.oneOf(['primary', 'secondary', 'ghost']),
    size: PropTypes.oneOf(['sm', 'md', 'lg']),
    children: PropTypes.string.isRequired,
    disabled: PropTypes.bool,
    onClick: PropTypes.func
}

Button.defaultProps = {
    variant: 'primary',
    size: 'md'
}