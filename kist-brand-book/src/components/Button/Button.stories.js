import Button from './Button'
import {fn} from 'storybook/test'


export default {
    title: 'Components/Button',
    component: Button,
    parameters: {
        layout: 'centered'
    },
    tags: ['autodocs'],
    args: {onClick: fn()}
}


export const Primary = {
    args: {
        children: 'Primary'
    }
}


export const Secondary = {
    args: {
        children: 'Secondary',
        variant: 'secondary'
    }
}

export const Ghost = {
    args: {
        children: 'Ghost',
        variant: 'ghost'
    }
}

export const Disabled = {
    args: {
        children: 'Disabled',
        disabled: true
    }
}