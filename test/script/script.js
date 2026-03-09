function updateCount(button, change){
    const input = button.parentElement.querySelector('input');
    let count = parseInt(input.value)
    count = count + change
    if (count < 0) {
        count = 0
    }
    input.value = count
}
