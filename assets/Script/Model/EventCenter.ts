
import { Component, _decorator, log } from "cc";
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
const {ccclass, property} = _decorator;
@ccclass("EventCenter")
export class EventCenter extends Component
{
    onLoad() {
        log("EventCenter 初始化！");
        //cc.game.addPersistRootNode(this.node);
    };
}
