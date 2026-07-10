import React from 'react'

const CardHeader = ({ heading }: { heading: string }) => {
    return (
        <h2 className="text-sm md:text-md lg:text-md font-semibold capitalize text-foreground/80 px-2 tracking-wide">
            {heading}
        </h2>
    )
}

export default CardHeader
