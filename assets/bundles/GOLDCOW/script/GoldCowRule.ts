import { _decorator, Component,Node } from 'cc';
const { ccclass, menu } = _decorator;

@ccclass('GoldCowRule')
@menu('Game/GoldCow/Rule')
export class GoldCowRule extends Component {

    onClose () {
        this.node.active = false; 
    }

    show (isPayTable: any = false) {
        this.node.active = true; 
        if (isPayTable) { 
            this.node.getChildByName("paytablePanel").active = true; 
            this.node.getChildByName("panel").active = false; 
        } else { 
        } 
    }

}
