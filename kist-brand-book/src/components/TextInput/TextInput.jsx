import { forwardRef, useId } from 'react'


const TextInput = forwardRef(function TextInput(
    {
        id,
        label,
        name,
        type = "text",
        value,
        defaultValue,
        placeholder,
        helperText,
        error,
        success,
        disabled = false,
        required = false,
        leftAdornment,
        rightAdornment,
        className = "",
        inputClassName = "",
        onChange,
        onBlur,
        onFocus,
        ...rest
    },
    ref
) {
    const generatedId = useId()
    const inputId = id || `kist-input-${generatedId}`
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;
    const successId = success ? `${inputId}-success` : undefined

    const describedBy = [errorId, successId, helperId].filter(Boolean).join(" ")

    const state = error ? "error" : success ? "success" : "default";

    return (
        <div
            className={["text-input", `text-input-${state}`, disabled ? "text-input--disabled" : "", leftAdornment ? "text-input--has-left-adornment" : "", rightAdornment ? "text-input--has-right-adornment" : "", className].filter(Boolean).join(" ")}>
            {label && (
                <label className="text-input__label" htmlFor={inputId}>
                    {label}
                    {required && <span className="text-input__required"> *</span>}
                </label>
            )}
            <div className='text-input__control-wrap'>
                {leftAdornment && (
                    <span className="text-input__adornment text-input__adornment-left">
                        {leftAdornment}
                    </span>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    name={name}
                    type={type}
                    value={value}
                    defaultValue={defaultValue}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                    aria-invalid={error ? "true" : undefined}
                    aria-describedBy={describedBy}
                    className={["text-input__control", inputClassName].filter(Boolean).join(" ")}
                    onChange={onChange}
                    onBlur={onBlur}
                    onFocus={onFocus}
                    {...rest} />
                {rightAdornment && (
                    <span className="text-input__adornment text-input__adornment-right">{rightAdornment}</span>
                )}
            </div>
            <div className="text-input__messages">
                {error && (
                    <p id={errorId} className='text-input__message text-input__message--error'>
                        {error}
                    </p>
                )}

                {!error && success && (
                    <p id={successId} className="kist-text-input__message kist-text-input__message--success">
                        {success}
                    </p>
                )}

                {helperText && (
                    <p id={helperId} className="kist-text-input__message kist-text-input__message--helper">
                        {helperText}
                    </p>
                )}
            </div>
        </div>
    )
})

export default TextInput 