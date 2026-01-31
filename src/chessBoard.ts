import {Color, HorizontalAllign, VerticleAllign, type CanvasKitGame } from "canvaskitgame"
import { colors, events } from "./main"
import { ClickEvent } from "./events"

export type Tile = {
    x: number,
    y: number,
    length: number
    offColor: boolean
}

export type Board = Tile[][]

export function getChessBoardDimensions(sideLength: number){
    const tileSize = Math.floor(sideLength/8)
    const board: Board = []
    
    for(let y = 0; y < 8; y++){
        const row: Tile[] = []
        for(let x = 0; x < 8; x++){
            row.push({
                x: tileSize * x,
                y: tileSize * y,
                length: tileSize,
                offColor: (x % 2 == 0  && y % 2 == 0) || (x % 2 != 0  && y % 2 != 0)
            })
        }
        board.push(row)
    }

    return board
}

const numToAlpMap = {"0": "a", "1": "b", "2": "c", "3": "d", "4": "e", "5": "f", "6": "g", "7": "h",}
export function initBoard(board: Board, ckg: CanvasKitGame){

    for(let y = 0; y < 8; y++){
        for(let x = 0; x < 8; x++){
            const curTile = board[y][x]
            const tileID = `${numToAlpMap[`${x}` as keyof typeof numToAlpMap]}${8 - y}`
            
            const text = ckg.newTextData(
                tileID + "-",
                curTile.x + 2,
                curTile.y + 2,
                tileID,
                10,
                new Color(0,0,0),
                HorizontalAllign.start,
                VerticleAllign.top
            )
            text.z = 1

            const tile = ckg.newRectangleData(
                tileID,
                curTile.x,
                curTile.y,
                curTile.length,
                curTile.length,
                true,
                curTile.offColor ? colors.white : colors.black,
            )

            tile.onClick = () => {
                events.emit(new ClickEvent(tile))
            }
        }
    }
}