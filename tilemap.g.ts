// Auto-generated code. Do not edit.
namespace myTiles {
    //% fixedInstance jres blockIdentity=images._tile
    export const transparency16 = image.ofBuffer(hex``);

    helpers._registerFactory("tilemap", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "level6":
            case "level6":return tiles.createTilemap(hex`100010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000209090909090909090909090909090804050505050505050505050505050507040505050c0c0c0c0c0c0c0505050505040505050c0c0c0c0c0c0c05050505050c0c0c0c0c0c0a0b0b0c0c0c0c0c0c0c0c0c0c0c0c0c0b0a0a0c0c0c0c0c0c0c0c0c0c0c0c0c0a0b0a0c0c0c0c0c0c0c050505050c0c0c0c0c0c0c0505050507040505050c0c0c0c0c0c0c050505050704050505050505050505050505050507040505050505050505050505050505070405050505050505050505050505050701060606060606060606060606060603`, img`
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
2 2 2 2 . . . . . . . 2 2 2 2 2 
. . . 2 . . . . . . . 2 . . . . 
. . . 2 2 2 2 2 2 2 2 2 . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 
`, [myTiles.transparency16,sprites.skillmap.islandTile6,sprites.skillmap.islandTile0,sprites.skillmap.islandTile8,sprites.skillmap.islandTile3,sprites.skillmap.islandTile4,sprites.skillmap.islandTile7,sprites.skillmap.islandTile5,sprites.skillmap.islandTile2,sprites.skillmap.islandTile1,sprites.dungeon.hazardLava0,sprites.dungeon.hazardLava1,sprites.builtin.brick], TileScale.Sixteen);
            case "level1":
            case "level1":return tiles.createTilemap(hex`1000100000000000000000000303030303030303000000000000000000000000000000000000000000000000000000000000000000000300000000030303030303030300000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003000000000303030000000000000000000303000000000000000000000000000000000300000000000000000000000000030303010103020203020203030303030303030303030202030202030203020302030203020302020302020302030203020302030203020203020203020302030203020302030202030202030203020305030403040304050304040304030503`, img`
. . . . . . . . 2 2 2 2 2 2 2 2 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . 2 . . . . 2 2 2 2 2 2 2 2 . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . 2 
. . . . 2 2 2 . . . . . . . . . 
2 2 . . . . . . . . . . . . . . 
. . 2 . . . . . . . . . . . . . 
2 2 2 2 2 2 . . 2 . . 2 2 2 2 2 
2 2 2 2 2 2 . . 2 . . 2 . 2 . 2 
. 2 . 2 . 2 . . 2 . . 2 . 2 . 2 
. 2 . 2 . 2 . . 2 . . 2 . 2 . 2 
. 2 . 2 . 2 . . 2 . . 2 . 2 . 2 
. 2 . 2 . 2 . . 2 . . 2 . 2 . 2 
`, [myTiles.transparency16,sprites.builtin.forestTiles17,sprites.builtin.forestTiles10,sprites.builtin.brick,sprites.dungeon.hazardLava1,sprites.dungeon.hazardLava0], TileScale.Sixteen);
            case "level2":
            case "level2":return tiles.createTilemap(hex`1000100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000`, img`
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
. . . . . . . . . . . . . . . . 
`, [myTiles.transparency16], TileScale.Sixteen);
        }
        return null;
    })

    helpers._registerFactory("tile", function(name: string) {
        switch(helpers.stringTrim(name)) {
            case "transparency16":return transparency16;
        }
        return null;
    })

}
// Auto-generated code. Do not edit.
