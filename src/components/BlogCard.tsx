import type { FC } from "react"

interface BlogProps{
    title: string
    shortDescription: string
    cover: string
}

const BlogCard: FC<BlogProps> = ({title, shortDescription, cover})=>{
return(
    <div>
        <div>
          <h3>{title}</h3>
          <p>{shortDescription}</p>
        </div>
    </div>
)

}


export default BlogCard