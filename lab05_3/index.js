// 練習題目
// 1. 讓所有 draggable 元素可以從一個 dropzone 拖拽到另一個 dropzone 中

let tempDiv = null

document.querySelectorAll('div[draggable="true"]').forEach((obj) => {
    obj.addEventListener('dragstart', () => {
        tempDiv = obj
    })
})

document.querySelectorAll('.dropzone').forEach((obj) => {
    obj.addEventListener('dragenter', (e) => {
        if(tempDiv != null) {
            obj.appendChild(tempDiv)
        }
    })
})