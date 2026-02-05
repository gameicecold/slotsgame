// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, Node } from 'cc';
const {ccclass, property} = _decorator;

@ccclass('HallEventBtn')

export default class HallEventBtn extends Component {

    @property(Label)
    name_lb: Label = null;

    @property(Node)
    redPoint: Node = null;

    @property(Node)
    select_nd:Node = null;

    @property(Node)
    unselect_nd:Node = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

    }

    bShowRedPoint(bshow = false){
        this.redPoint.active = bshow
    }

    bSelect(bs = false){
        this.unselect_nd.active = !bs;
        this.select_nd.active = bs;
    }

    setNameLb(text){
        this.name_lb.string = text + ""
    }

    // update (dt) {}
}
