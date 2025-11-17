import React from 'react'
import {Image} from "../Image/Image"
const Card = ({project}, cardDivClass, projectOrCertify) => {
  return (
    <>
    {projectOrCertify == "project"?
    <div>
        <Image/>

    </div>}
    </>
  )
}

export default Card