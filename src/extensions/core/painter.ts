import { useExtensionService } from '@/services/extensionService'

useExtensionService().registerExtension({
  name: 'Comfy.Painter',

  async nodeCreated(node) {
    if (node.constructor.comfyClass !== 'PainterNode') return

    const [oldWidth, oldHeight] = node.size
    node.setSize([Math.max(oldWidth, 450), Math.max(oldHeight, 550)])
  }
})
