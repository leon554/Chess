import { CanvasKit, Color, CanvasKitGame, RectangleData, type ShapeData} from 'canvaskitgame'
import './style.css'
import { initBoard, getChessBoardDimensions } from './chessBoard'
import { EventBus } from './eventBus'
import { ClickEvent } from './events'
import { movePiece, placePieces } from './pieces'

const ckg = new CanvasKitGame(new CanvasKit("chessBoard", 500, 500))
export const events = new EventBus()
ckg.sortZOnNewShapeCreation = true

export const colors = {
    black: new Color(199, 194, 181),
    white: new Color(41, 102, 55),
    gray: new Color(150, 150, 150)
}

initBoard(getChessBoardDimensions(500), ckg)
const pieceRegister = placePieces(ckg)


type GameData = {
    prevTileId: string | undefined,
    prevTileColor: Color | undefined;
    selectedPiece: ShapeData | undefined
}
const gameData: GameData = {
    prevTileId: "",
    prevTileColor: undefined,
    selectedPiece: undefined
}

events.on(ClickEvent, (payload) => {
    const selectedTileId = payload.tile.tag

    if(gameData.prevTileId){
        const prevTile = ckg.entities.get(gameData.prevTileId)! as RectangleData
        prevTile.color = gameData.prevTileColor!
    }

    if(gameData.prevTileId == selectedTileId){
        removeSelection()
        return
    }

    if(gameData.selectedPiece){
        movePiece(ckg, pieceRegister, gameData.prevTileId!, selectedTileId)
        removeSelection()
        return
    }

    gameData.prevTileId = selectedTileId
    gameData.prevTileColor = payload.tile.color
    payload.tile.color = colors.gray

    gameData.selectedPiece = pieceRegister.get(selectedTileId)
})

function removeSelection(){
    gameData.prevTileId = undefined
    gameData.selectedPiece = undefined
}


function loop(){
    ckg.drawFrame()
    requestAnimationFrame(loop)
}

loop()