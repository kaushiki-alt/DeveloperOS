import { Button } from './button'

const CardUtilityButton = ({ text }: { text: string }) => {
    return (
        <Button variant='secondary' className="text-xs capitalize rounded-md  text-foreground/80 tracking-wide">
            {text}
        </Button>
    )
}

// add function prop to it

export default CardUtilityButton
