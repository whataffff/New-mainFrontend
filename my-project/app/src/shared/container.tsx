import { cn } from "@/lib/utils"
interface Props  {
    children?: React.ReactNode,
    classname?:string
}
export const Container:React.FC<Props> = ({children,classname}) => {
    return <div className={cn("max-w-7xl mx-auto box-border",classname)}>{children}</div>
}