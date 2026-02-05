import { _decorator, Component, Node, assetManager, instantiate, Sprite, Label } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
// // 水果奖励层（似乎没用）

@ccclass('SlotsPrizeLayer')
export default class PrizeLayer extends Component {
    @property(Node)
    content: Node | null = null;
    @property(Node)
    prizeItem: Node | null = null;
    start () {

    }
    setPrize(pData:Array<any>)
    {
        this.content.removeAllChildren();
//        // 创建奖品
        let bundle = assetManager.getBundle('FruitSlot');
        for (let i = 0; i<pData.length; i++)
        {
            let fruitId = pData[i].fruitid;
            let nCount = pData[i].count;
            let pItem = instantiate(this.prizeItem);
            pItem.active = true;
            this.content.addChild(pItem)
//            // 设置奖品的图片
            let spName = `slot_el_${fruitId}`;
            let pFrame = ExternalFun.getSingleSpriteFrame1("fruit/"+spName, bundle);
            pItem.getChildByName("sp").getComponent(Sprite).spriteFrame = pFrame;
//            // 设置数量
            pItem.getChildByName("num").getComponent(Label).string = "/" + nCount;
        }
       
        
        
    }
}


/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { ExternalFun } from "../../../../Script/External/ExternalFun";
// 
// const {ccclass, property} = cc._decorator;
// 
// // 水果奖励层（似乎没用）
// @ccclass
// export default class PrizeLayer extends cc.Component {
// 
//     @property(cc.Node)
//     content: cc.Node = null;
// 
//     @property(cc.Node)
//     prizeItem: cc.Node = null;
// 
//     start () {
// 
//     }
// 
//     setPrize(pData:Array<any>)
//     {
//         this.content.removeAllChildren();
//         // 创建奖品
//         let bundle = cc.assetManager.getBundle('FruitSlot');
//         for (let i = 0; i<pData.length; i++)
//         {
//             let fruitId = pData[i].fruitid;
//             let nCount = pData[i].count;
// 
//             let pItem = cc.instantiate(this.prizeItem);
//             pItem.active = true;
//             this.content.addChild(pItem)
//             // 设置奖品的图片
//             let spName = `slot_el_${fruitId}`;
//             let pFrame = ExternalFun.getSingleSpriteFrame("fruit/"+spName, bundle);
//             pItem.getChildByName("sp").getComponent(cc.Sprite).spriteFrame = pFrame;
//             // 设置数量
//             pItem.getChildByName("num").getComponent(cc.Label).string = "/" + nCount;
//         }
//        
//         
//         
//     }
// }
