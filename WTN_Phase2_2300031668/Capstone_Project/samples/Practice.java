public class Practice {
    static int square(int x) {
        return x * x;
    }

    public static void main(String[] args) {
        for (int x : new int[] {-3, 0, 5}) {
            System.out.println(x + " squared = " + square(x));
        }
    }
}
