/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// export class CardData {
//     /**
//      * 0 - 方块  1 - 梅花  2 - 红桃  3 - 黑桃
//      */
//     // private MASK_COLOR:number =	0xF0;								//花色掩码
//     // private MASK_VALUE:number = 0x0F;								//数值掩码
//     private color: number = 0;
//     private index: number = 0;
//     public id: number = 0;//牌值
//     public sortValue: number = 0;
//     public static G_SUIT_NUM: number = 16;
// 
//     public constructor(id: any) {
//         this.id = id;
//         this.index = id % CardData.G_SUIT_NUM;
//         this.color = Math.floor(id / CardData.G_SUIT_NUM);
//         this.sortValue = this.index;
//         if (this.index == 1)//A
//         {
//             this.sortValue = 13.5;
//         } else if (this.index == 2) //2
//         {
//             this.sortValue = 13.7;
//         }
//     }
//     /**0 - 方块 1 - 梅花 2 - 红桃 3 - 黑桃 */
//     public getColor(): number {
//         return this.color;
//     }
// 
//     /**  A - K */
//     public getIndex(): number {
//         return this.index;
//     }
// 
//     
//     public getCardSkin():string {
//         // var str:string = "card_player_"
//         // if(this.getColor()==0 && this.getIndex()<10)
//         //     str = "card_player_0" + this.getIndex();
//         // else
//         //     str = "card_player_" + (this.getColor()*13 + this.getIndex());
// 
//         var str:string = "ddzPoker"
//         if(this.getColor()==0 && this.getIndex()<10)
//             str = "ddzPoker" + this.getIndex();
//         else
//             str = "ddzPoker" + (this.getColor()*13 + this.getIndex());
//         return str;
//     }
// }
