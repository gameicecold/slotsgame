import { _decorator, Component } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";

@ccclass('BindMobileLayer')
export class BindMobileLayer extends Component {
    _sureAction:any;
    _cancelAction:any;
    
    // @property(Node)
    // sureNode: Node ;
    // @property(Node)
    // cancelNode: Node ;
    


    // LIFE-CYCLE CALLBACKS:

    onLoad () {
        //game.addPersistRootNode(this.node);
        this.node.active = false;
        var nodeAction = this.node.getChildByName("nodeAction");
        ExternalFun.openLayerAction2(nodeAction, null);
    }

    onEnable(){
        
    }

    start () {

    }

    public showTip(sureCb = null, cancelCb = null) {
        this.node.active = true;
        if (sureCb)
            this._sureAction = sureCb;
        if (cancelCb)
            this._cancelAction = cancelCb;
    }

    onDisable() {
        // this._sureAction = null;
        // this._cancelAction = null;
    }

    sureClick() {
        if (this._sureAction)
            this._sureAction();
        //this.hidTip();
        this.node.removeFromParent();
    }

    cancelClick() {
        if (this._cancelAction)
            this._cancelAction();
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();
        //this.hidTip();
    }
    hidTip() {
        this.node.active = false;
    }

    // update (dt) {}
}
