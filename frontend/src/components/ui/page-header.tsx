type PageHeaderProps = {
    title: string;
    description: string;
};

const PageHeader = ({
    title,
    description,
}: PageHeaderProps) => {
    return (
        <div className="">
                <h2 className="text-foreground text-xl md:text-xl lg:text-2xl font-semibold tracking-wide">
                {title}
            </h2>

                <p className="text-sm md:text-md text-muted-foreground font-normal">
                {description}
            </p>
        </div>
    );
};

export default PageHeader;