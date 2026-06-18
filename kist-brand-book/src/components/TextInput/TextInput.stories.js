import TextInput from "./TextInput";


export default {
    title: 'Components/TextInput',
    component: TextInput,
    tags: ['autodocs']
}


export const Basic = {
    args: {
        placeholder: 'Input some text...'
    }
}

export const WithLabel = {
    args: {
        placeholder: 'Input some text...',
        label: 'This is a label'
    }
}

export const Required = {
    args: {
        placeholder: 'input some',
        required: true,
        label: 'Required'
    }
}

export const Success = {
    args: {
        placeholder: 'Wow!',
        success: 'What a Success!'
    }
}