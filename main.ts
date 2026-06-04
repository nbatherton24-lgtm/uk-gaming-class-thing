namespace SpriteKind {
    export const Goal = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    Paul.setVelocity(0, -150)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Goal, function (sprite, otherSprite) {
    game.setGameOverMessage(true, "U MADE IT:)")
    game.gameOver(true)
    music.play(music.melodyPlayable(music.buzzer), music.PlaybackMode.UntilDone)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    game.setGameOverMessage(false, "CRY:(")
    game.gameOver(false)
    music.play(music.melodyPlayable(music.smallCrash), music.PlaybackMode.UntilDone)
})
let Paul: Sprite = null
Paul = sprites.create(img`
    d d d d d d d d d d d d f f d d 
    d d d d d d d d d d d f d d d d 
    d d f f f f f d d f f d d d d d 
    d d d d d d d d d d d d d d d d 
    d d d f f f d d d d f f f d d d 
    d d f 1 9 9 f d d f 9 9 1 f d d 
    d d d f f f d d d d f f f d d d 
    d d d d d d d d d d d d d d d d 
    d d d d d d d d d d d d d d d d 
    d d f f f f f f f f f f f f d d 
    d d d f 1 1 1 1 1 1 1 1 f d d d 
    d d d d f 1 1 1 1 1 1 f d d d d 
    d d d d d f f f f f f d d d d d 
    d d d d d d d d d d d d d d d d 
    d d d d d d d d d d d d d d d d 
    d d d d d d d d d d d d d d d d 
    `, SpriteKind.Player)
controller.moveSprite(Paul, 100, 0)
scene.setBackgroundColor(9)
Paul.ay = 300
tiles.setCurrentTilemap(tilemap`level1`)
scene.cameraFollowSprite(Paul)
let Goal1 = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . d d . . . . . 
    . . . . . . . . d d d d . . . . 
    . 2 2 2 2 2 2 2 2 d d . . . . . 
    . 2 2 2 1 1 2 2 2 d d . . . . . 
    . 2 2 1 1 1 1 2 2 d d . . . . . 
    . 2 2 1 1 1 1 2 2 d d . . . . . 
    . 2 2 2 1 1 2 2 2 d d . . . . . 
    . 2 2 2 2 2 2 2 2 d d . . . . . 
    . . . . . . . . . d d . . . . . 
    . . . . . . . . . d d . . . . . 
    . . . . . . . . . d d . . . . . 
    . . . . . . . . . d d . . . . . 
    . . . . . . . . . d d . . . . . 
    . . . . . . . . . d d . . . . . 
    . . . . . . . . . d d . . . . . 
    `, SpriteKind.Goal)
Goal1.setPosition(2, 116)
let myEnemy = sprites.create(img`
    d d d d d d d d d d d d d d d d 
    d d f d d d d d d d d d d f d d 
    d d f f f d d d d d d f f f d d 
    d d d d f f d d d d f f d d d d 
    d d d d d d d d d d d d d d d d 
    d d f f f f d d d d f f f f d d 
    d f 1 1 2 2 f d d f 2 2 1 1 f d 
    d f 1 2 2 2 f d d f 2 2 2 1 f d 
    d d f f f f d d d d f f f f d d 
    d d d d d d d d d d d d d d d d 
    d d d d d d d d d d d d d d d d 
    d d d d f f f f f f f f d d d d 
    d d d f d d d d d d d d f d d d 
    d d f d d d d d d d d d d f d d 
    d f d d d d d d d d d d d d f d 
    d d d d d d d d d d d d d d d d 
    `, SpriteKind.Enemy)
myEnemy.setPosition(150, 20)
myEnemy.follow(Paul, 50)
