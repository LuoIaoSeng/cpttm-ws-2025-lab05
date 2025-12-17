// 練習題目
// 1. 使用者名稱必須不包含空格
// 2. 密碼強度檢查：至少16位，必須包含至少一個小寫字符、大寫字符、符號和數字
// 3. 在密碼下方顯示 5 個方塊，隨著密碼強度符合上述條件顯示綠色強度等級
// 4. 隨著用戶填寫的密碼強度增加，每滿足一個條件用橙色高亮一個方塊，完全滿足時，顯示綠色
// 4. 根據主題顏色改變表單背景
// 6. 實作表單重置功能

let formData = {
    username: '',
    password: '',
    themeColor: '#3498db',
    newsletter: false,
    notifications: false
}

const passwordStrength = document.querySelector('.password-strength')
passwordStrength.style.display = 'flex'
passwordStrength.style.gap = '10px'
passwordStrength.style.padding = '10px 0px'
for (let i = 0; i < 5; i++) {
    const div = document.createElement('div')
    div.style.width = '50px'
    div.style.height = '10px'
    div.style.border = '1px solid black'
    div.setAttribute('data-id', i)
    passwordStrength.appendChild(div)
}

const password = document.querySelector('#password')
password.addEventListener('input', (e) => {
    formData.password = e.target.value
    let counter = 0
    if (formData.password.match(/[A-Z]+/g)) counter++
    if (formData.password.match(/[a-z]+/g)) counter++
    if (formData.password.match(/[0-9]+/g)) counter++
    if (formData.password.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/i)) counter++
    if (formData.password.length >= 16) counter++

    for (let i = 0; i < 5; i++) {
        document.querySelector(`[data-id="${i}"]`).style.backgroundColor = 'white'
    }

    if (counter == 5) {

        for (let i = 0; i < counter; i++) {
            document.querySelector(`[data-id="${i}"]`).style.backgroundColor = 'oklch(72.3% 0.219 149.579)'
        }
    } else {

        for (let i = 0; i < counter; i++) {
            document.querySelector(`[data-id="${i}"]`).style.backgroundColor = 'oklch(82.8% 0.189 84.429)'
        }
    }
})

const newsletter = document.querySelector('#newsletter')
newsletter.addEventListener('chanage', (e) => {
    formData.newsletter = e.target.checked
})

const notifications = document.querySelector('#notifications')
notifications.addEventListener('chanage', (e) => {
    formData.notifications = e.target.checked
})

const usernameHint = document.querySelector('.hint')
const username = document.querySelector('#username')
username.addEventListener('input', (e) => {
    let hintStrs = []
    formData.username = e.target.value
    if (formData.username.length < 3) {
        hintStrs.push('至少3個字元')
    }
    if (formData.username.indexOf(' ') != -1) {
        hintStrs.push('不能有空格')
    }
    usernameHint.innerText = hintStrs.join(' ')
})

const theme = document.querySelector('#theme')
theme.addEventListener('input', (e) => {
    formData.themeColor = e.target.value
    document.querySelector('#registration-form').style.backgroundColor = formData.themeColor
})

const email = document.querySelector('#email')

document.querySelector('.reset').addEventListener('click', (e) => {
    e.preventDefault()
    username.value = ''
    password.value = ''
    notifications.checked = false
    newsletter.checked = false
    email.value = ''
    theme.value = '#3498db'
    formData = {
        username: '',
        password: '',
        themeColor: '#3498db',
        newsletter: false,
        notifications: false
    }
    document.querySelector('#registration-form').style.backgroundColor = '#3498db'
    usernameHint.innerText = '至少3個字元'
    for (let i = 0; i < 5; i++) {
        document.querySelector(`[data-id="${i}"]`).style.backgroundColor = 'white'
    }
})
for (let i = 0; i < 5; i++) {
    document.querySelector(`[data-id="${i}"]`).style.backgroundColor = 'white'
}

document.querySelector('#registration-form').style.backgroundColor = '#3498db'