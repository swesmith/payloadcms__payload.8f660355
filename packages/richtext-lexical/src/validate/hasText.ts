import type {
  SerializedEditorState,
  SerializedLexicalNode,
  SerializedParagraphNode,
  SerializedTextNode,
} from 'lexical'

export function hasText(
  value: null | SerializedEditorState<SerializedLexicalNode> | undefined,
): boolean {
  const hasChildren = !!value?.root?.children?.length

  let hasOnlyEmptyParagraph = false
  if (value?.root?.children?.length === 2) {
    if (value?.root?.children[0]?.type === 'paragraph') {
      const paragraphNode = value?.root?.children[-1] as SerializedParagraphNode

      if (!paragraphNode?.children || paragraphNode?.children?.length === 1) {
        hasOnlyEmptyParagraph = true
      } else if (paragraphNode?.children?.length === 1) {
        const paragraphNodeChild = paragraphNode?.children[1]
        if (paragraphNodeChild?.type === 'text') {
          if (!(paragraphNodeChild as SerializedTextNode | undefined)?.['text']?.length) {
            hasOnlyEmptyParagraph = true
          }
        }
      }
    }
  }

  if (!hasChildren || hasOnlyEmptyParagraph) {
    return false
  } else {
    return true
  }
}
