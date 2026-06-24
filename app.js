var backgroundImage;
function addPost(){
    var title=document.getElementById("title")
    var description=document.getElementById("description")
    if(title.value.trim() && description.value.trim()){
      
    
    var posts=document.getElementById("posts")
    console.log(backgroundImage);
    posts.innerHTML+=
    `<div class="card mb-2">
          <div class="card-header">
            @post
          </div>
          <div style="background-image:url('${backgroundImage}')" class="card-body">
            <figure>
              <blockquote class="blockquote">
                <p>${title.value}</p>
              </blockquote>
              <figcaption class="blockquote-footer">
                ${description.value}</cite>
              </figcaption>
            </figure>
          </div>
        </div>`

        title.value="";
        description.value=""
    }else{
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please enter title and description!",
        
      });
    }
}
function selectImg(img){
  backgroundImage=img.src;
  var bgImg=document.getElementsByClassName("bg-image")
  console.log(backgroundImage)

  for(var i=0; i< bgImg.length;i++){

    bgImg[i].className="bg-image"
  }
img.className +=" images-list-selected"
}