input.onButtonPressed(Button.A, function () {
    led.unplot(me_X, me_Y)
    me_X += 1
    if (me_X > 4) {
        me_X = 0
    }
})
input.onButtonPressed(Button.AB, function () {
    if (me_X == tre_X && me_Y == tre_Y) {
        basic.showIcon(IconNames.Heart)
        basic.pause(500)
        tre_X = randint(0, 4)
        tre_Y = randint(0, 4)
        led.plot(tre_X, tre_Y)
        basic.pause(20)
        led.unplot(tre_X, tre_Y)
    } else {
        basic.showIcon(IconNames.Asleep)
        basic.pause(200)
    }
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    led.unplot(me_X, me_Y)
    me_Y += 1
    if (me_Y > 4) {
        me_Y = 0
    }
})
let tre_Y = 0
let tre_X = 0
let me_Y = 0
let me_X = 0
me_X += 0
me_Y += 0
tre_X = randint(0, 4)
tre_Y = randint(0, 4)
led.plot(tre_X, tre_Y)
basic.pause(20)
led.unplot(tre_X, tre_Y)
basic.forever(function () {
    led.toggle(me_X, me_Y)
    basic.pause(100)
})
