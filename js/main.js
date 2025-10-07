let images = Array.from(document.querySelectorAll( ".col-4 img" ))
let showImage = document.querySelector( ".image-container img" )
let icons = document.querySelector(".icons")
let imageContainer = document.querySelector(".image-container")
let arrowLeft = document.querySelector(".fa-arrow-left")
let arrowRight = document.querySelector(".fa-arrow-right")
let exit = document.querySelector(".fa-circle-xmark ")

let index = 0

function mainFunction ()
{
    addEvent()
    exitImage()
    nextImage()
    preImage()
}

function addEvent ()
{
    for ( let i = 0; i < images.length; i++ )
        {
            images[ i ].addEventListener( "click", (e) =>
            {
                showImage.setAttribute( "src", `${ e.target.src }` ) 
    
                setTimeout( () =>
                {
                    imageContainer.classList.replace("d-none" , "d-block")
                } , 100)
            })
        }
}

function closeFunction ()
{
    imageContainer.classList.replace("d-block" , "d-none")
}

function exitImage ()
{
    exit.addEventListener( "click", closeFunction)
    
    imageContainer.addEventListener( "click", closeFunction)
    document.addEventListener( "keyup", (e) =>
    {
        if ( e.key === "Escape" )
        {
            closeFunction()
        }
    } )
    
    icons.addEventListener( "click", (e) =>
    {
        e.stopPropagation()
    })
}

function getIndex ()
{
    for ( let i = 0; i < images.length; i++ )
        {
            if ( showImage.src === images[ i ].src )
            {
                index = images.indexOf( images[ i ] )
                break;
            }
        }
}

function nextImgFunction ()
{
    getIndex()
    index++
    index = index % images.length
    showImage.setAttribute( "src", `${ images[ index ].src }` )
}

function preImgFunction ()
{
    getIndex()
    index-- 
    if ( index == -1 )
    {
        index = images.length - 1
    }
    showImage.setAttribute( "src", `${ images[ index ].src }` )
}

function nextImage ()
{
    arrowRight.addEventListener( "click", nextImgFunction)
    document.addEventListener( "keyup", (e) =>
    {
        console.log(e.key)
        if ( e.key == "ArrowRight" )
        {
            nextImgFunction()
        }
    })
}

function preImage ()
{
    arrowLeft.addEventListener( "click", preImgFunction )
    document.addEventListener( "keyup", (e) =>
    {
        if ( e.key === 'ArrowLeft' )
        {
            preImgFunction()
        }
    })
}

mainFunction()