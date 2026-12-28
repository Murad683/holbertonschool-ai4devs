#include <stdio.h>

/**
 * array_sum - adds up all the values of an integer array
 * @numbers: the array
 * @length: the number of values in the array
 *
 * Return: the sum of the values
 */
int array_sum(int numbers[], size_t length)
{
	int sum = 0;
	size_t i;

	for (i = 0; i < length; i++)
		sum += numbers[i];
	return (sum);
}

/**
 * main - prints the sum of a test array
 *
 * Return: Always 0
 */
int main(void)
{
	int numbers[] = {1, 2, 3, 4, 5};
	size_t length = sizeof(numbers) / sizeof(numbers[0]);

	printf("%d\n", array_sum(numbers, length));
	return (0);
}
