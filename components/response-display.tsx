'use client'

interface ResponseDisplayProps {
  content: string
}

export function ResponseDisplay({ content }: ResponseDisplayProps) {
  // Parse and format the response content
  const parseContent = (text: string) => {
    type ElementType = 
      | { type: 'paragraph'; text: string; id: string }
      | { type: 'bullet' | 'number'; items: string[]; id: string };

    const lines = text.split('\n')
    const elements: ElementType[] = []
    let currentList: string[] = []
    let listType: 'bullet' | 'number' | null = null

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()

      if (!line) {
        if (currentList.length > 0 && listType) {
          elements.push({
            type: listType,
            items: currentList,
            id: `list-${i}`,
          })
          currentList = []
          listType = null
        }
        continue
      }

      // Check for bullet points
      if (line.match(/^[-•*]\s+/)) {
        const itemText = line.replace(/^[-•*]\s+/, '')
        if (listType !== 'bullet') {
          if (currentList.length > 0 && listType) {
            elements.push({
              type: listType,
              items: currentList,
              id: `list-${i}`,
            })
            currentList = []
          }
          listType = 'bullet'
        }
        currentList.push(itemText)
      }
      // Check for numbered lists
      else if (line.match(/^\d+\.\s+/)) {
        const itemText = line.replace(/^\d+\.\s+/, '')
        if (listType !== 'number') {
          if (currentList.length > 0 && listType) {
            elements.push({
              type: listType,
              items: currentList,
              id: `list-${i}`,
            })
            currentList = []
          }
          listType = 'number'
        }
        currentList.push(itemText)
      }
      // Regular paragraph
      else {
        if (currentList.length > 0 && listType) {
          elements.push({
            type: listType,
            items: currentList,
            id: `list-${i}`,
          })
          currentList = []
          listType = null
        }
        elements.push({
          type: 'paragraph',
          text: line,
          id: `para-${i}`,
        })
      }
    }

    // Add remaining list
    if (currentList.length > 0 && listType) {
      elements.push({
        type: listType,
        items: currentList,
        id: `list-end`,
      })
    }

    return elements
  }

  // Parse inline formatting like bold, italic, code
  const renderInlineFormat = (text: string) => {
    // Basic HTML escape to prevent XSS
    const escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
      
    // Replace markdown inline formatting with HTML
    const html = escaped
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/_(.*?)_/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-gray-100 px-1 py-0.5 rounded text-sm">$1</code>');
      
    return { __html: html };
  }

  const elements = parseContent(content)

  return (
    <div className="space-y-4 text-sm leading-relaxed">
      {elements.map((element) => {
        if (element.type === 'paragraph') {
          return (
            <p 
              key={element.id} 
              className="text-gray-800"
              dangerouslySetInnerHTML={renderInlineFormat(element.text)}
            />
          )
        } else if (element.type === 'bullet') {
          return (
            <ul key={element.id} className="list-disc list-inside space-y-2 text-gray-800">
              {element.items.map((item, idx) => (
                <li 
                  key={`${element.id}-${idx}`}
                  dangerouslySetInnerHTML={renderInlineFormat(item)}
                />
              ))}
            </ul>
          )
        } else if (element.type === 'number') {
          return (
            <ol
              key={element.id}
              className="list-decimal list-inside space-y-2 text-gray-800"
            >
              {element.items.map((item, idx) => (
                <li 
                  key={`${element.id}-${idx}`}
                  dangerouslySetInnerHTML={renderInlineFormat(item)}
                />
              ))}
            </ol>
          )
        }
        return null
      })}
    </div>
  )
}
