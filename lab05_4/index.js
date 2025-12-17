// 練習題目
// 1. 按下 add box 在 draggable-wrapper 里新增一個 div
// 2. draggable-wrapper 里的 div 可以拖拽移動

let counter = 4

let selectObj = null

const wrapper = document.querySelector('.draggable-wrapper')

document.querySelector('button').addEventListener('click', () => {
    const d = document.createElement('div')
    d.innerText = counter + ''
    d.style['top'] = `${Math.random() * (wrapper.offsetHeight - 50)}px`
    d.style['left'] = `${Math.random() * (wrapper.offsetWidth - 50)}px`
    d.addEventListener('mousedown', () => {
        selectObj = d
    })
    wrapper.appendChild(d)
    counter++
})

document.querySelectorAll('.draggable-wrapper > div').forEach((obj) => {
    obj.style['top'] = `${Math.random() * (wrapper.offsetHeight - 50)}px`
    obj.style['left'] = `${Math.random() * (wrapper.offsetWidth - 50)}px`

    obj.addEventListener('mousedown', () => {
        selectObj = obj
    })
})

wrapper.addEventListener('mousemove', (e) => {
    if (selectObj != null) {
        selectObj.style['top'] = (e.clientY - selectObj.offsetHeight) + 'px'
        selectObj.style['left'] = (e.clientX - selectObj.offsetWidth) + 'px'
    }
})

wrapper.addEventListener('mouseup', () => {
    selectObj = null
})

wrapper.addEventListener('mouseleave', () => {
    selectObj = null
})
