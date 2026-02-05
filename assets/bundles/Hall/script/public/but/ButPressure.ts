// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Button, Node } from 'cc';
const {ccclass, property} = _decorator;

@ccclass('ButPressure')

export class ButPressure extends Component {

    @property(Button)
    butclick: Button = null;

    @property(Node)
    sprLight: Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        this.sprLight.active = false;
        this.butclick.node.on(Node.EventType.TOUCH_START,this.onClickStart,this);
        this.butclick.node.on(Node.EventType.TOUCH_MOVE,this.onClickMove,this);
        this.butclick.node.on(Node.EventType.TOUCH_END,this.onClickEnd,this);
        this.butclick.node.on(Node.EventType.TOUCH_CANCEL,this.onClickCancel,this);
    }

    onClickStart(event){
        this.sprLight.active = true;
    }
    onClickMove(event){
        this.sprLight.active = true;
    }
    onClickEnd(event){
        this.sprLight.active = false;
    }
    onClickCancel(event){
        this.sprLight.active = false;
    }

    // update (dt) {}
}
