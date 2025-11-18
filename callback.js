function uploadvideo(callback){
    console.log("uploading")
    setTimeout(()=>{
        console.log("upload done")
        callback()
    },2000)
}
function publishvideo(publish){
    console.log("publishing")
    setTimeout(()=>{
        console.log("publish done")
        publish()
    },2000)
}
function notify(){
    console.log("notification send")
}
uploadvideo(function(){
    publishvideo(function(){
        notify()
    })
})