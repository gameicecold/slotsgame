import { _decorator, Component } from 'cc';
const { ccclass, menu } = _decorator;

@ccclass('AztecRule')
@menu('Game/Aztec/Rule')
export class AztecRule extends Component {

    onClose () {
        this.node.active = false; 
    }

    show () {
        this.node.active = true; 
    }

}
