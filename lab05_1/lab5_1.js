// 練習題目
// 1. 找到所有帶有 'item' 類別的元素
// 2. 從 active 項目找到其父元素 ul
// 3. 找到第一個 .tag 元素的父文章
// 4. 找到 section 元素的所有直接子元素

const practice = {}

practice.items = document.querySelectorAll('.item')
practice.active = document.querySelector('.active')
practice.tagParent = document.querySelector('.tag').parentElement
practice.sectionChildren = document.querySelectorAll('section > *')

console.log(practice)