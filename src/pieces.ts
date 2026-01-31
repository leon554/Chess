import { Animation, Color, type CanvasKitGame, type RectangleData, type ShapeData} from "canvaskitgame";


export function placePieces(ckg: CanvasKitGame){
    const s1 = ckg.entities.get("d3")! as RectangleData
    const pos = getPosFromTileId(ckg, s1.tag)
    const pieceRegister = new Map<string, ShapeData>()

    pieceRegister.set(s1.tag, ckg.newCircleData(
        `pawn`,
        pos.x,
        pos.y,
        s1.width/4,
        true,
        new Color(40, 40, 40)
    ))
    return pieceRegister
}

export function getPosFromTileId(ckg: CanvasKitGame, tileId: string){
    const s1 = ckg.entities.get(tileId)! as RectangleData
    return {x: s1.x + s1.width/2, y: s1.y + s1.height/2}
}

export function movePiece(ckg: CanvasKitGame, pieceRegister: Map<string, ShapeData>, fromTileId: string, toTileId: string){
    const piece = pieceRegister.get(fromTileId)!
    pieceRegister.delete(fromTileId)

    const newPos = getPosFromTileId(ckg, toTileId)

    piece.addAnimation(new Animation(
        [piece.x, piece.y],
        [newPos.x, newPos.y],
        ["x", "y"],
        "easeInOut",
        0.5, false
    ))
    pieceRegister.set(toTileId, piece)
}

export function extractPieceTagData(tag: string){
    const components = tag.split("|")

    return{
        position: components[0],
        pieceType: components[1]
    }
}