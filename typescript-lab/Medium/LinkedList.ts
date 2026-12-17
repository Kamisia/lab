type ListNode<T> = {
  value: T;
  prev: ListNode<T> | null;
  next: ListNode<T> | null;
};

export class LinkedList<TElement> {
  private ends: {
    head: ListNode<TElement>;
    tail: ListNode<TElement>;
  } | null = null;
  private size = 0;

  public push(element: TElement): void {
    const node: ListNode<TElement> = {
      value: element,
      prev: this.ends?.tail ?? null,
      next: null,
    };

    if (this.ends === null) {
      this.ends = { head: node, tail: node };
    } else {
      this.ends.tail.next = node;
      this.ends.tail = node;
    }
    this.size++;
  }

  public pop(): TElement | undefined {
    if (this.ends === null) return undefined;
    return this.removeNode(this.ends.tail);
  }

  public shift(): TElement | undefined {
    if (this.ends === null) return undefined;
    return this.removeNode(this.ends.head);
  }

  public unshift(element: TElement): void {
    const node: ListNode<TElement> = {
      value: element,
      prev: null,
      next: this.ends?.head ?? null,
    };

    if (this.ends === null) {
      this.ends = { head: node, tail: node };
    } else {
      this.ends.head.prev = node;
      this.ends.head = node;
    }
    this.size++;
  }

  public delete(element: TElement): void {
    let current = this.ends?.head ?? null;
    while (current !== null) {
      if (current.value === element) {
        this.removeNode(current);
        return;
      }
      current = current.next;
    }
  }

  public count(): number {
    return this.size;
  }

  private removeNode(node: ListNode<TElement>): TElement {
    const { prev, next } = node;

    if (prev !== null) prev.next = next;
    if (next !== null) next.prev = prev;

    if (prev === null && next === null) {
      this.ends = null;
    } else if (this.ends !== null) {
      if (prev === null && next !== null) this.ends.head = next;
      if (next === null && prev !== null) this.ends.tail = prev;
    }

    this.size--;
    return node.value;
  }
}
